using Microsoft.EntityFrameworkCore;
using Mission11Backend.Models;

namespace Mission11Backend.Data;

public class BookStoreContext : DbContext
{
    public BookStoreContext(DbContextOptions<BookStoreContext> options) : base(options)
    {
    }

    public DbSet<Book> Books => Set<Book>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Book>(entity =>
        {
            entity.ToTable("Books");

            entity.HasKey(e => e.BookID);
            entity.Property(e => e.BookID).ValueGeneratedOnAdd();

            entity.Property(e => e.Title).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.Author).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.Publisher).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.ISBN).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.Classification).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.Category).IsRequired().HasColumnType("TEXT");
            entity.Property(e => e.PageCount).IsRequired().HasColumnType("INTEGER");
            entity.Property(e => e.Price).IsRequired().HasColumnType("REAL");
        });
    }
}

